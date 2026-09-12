#include <stdbool.h>
#include <stdint.h>
#include <stdlib.h>
#include <malloc.h>
#include <stdio.h>
#include <coreinit/cache.h>
#include <coreinit/screen.h>
#include <coreinit/thread.h>
#include <coreinit/time.h>
#include <proc_ui/procui.h>
#include <vpad/input.h>
#include <whb/proc.h>
static void *tv_buffer=NULL,*pad_buffer=NULL;
static uint32_t tv_bytes=0,pad_bytes=0;
static bool screens_init(void){
 OSScreenInit();tv_bytes=OSScreenGetBufferSizeEx(SCREEN_TV);pad_bytes=OSScreenGetBufferSizeEx(SCREEN_DRC);
 tv_buffer=memalign(0x100,tv_bytes);pad_buffer=memalign(0x100,pad_bytes);
 if(!tv_buffer||!pad_buffer){free(tv_buffer);free(pad_buffer);tv_buffer=pad_buffer=NULL;OSScreenShutdown();return false;}
 OSScreenSetBufferEx(SCREEN_TV,tv_buffer);OSScreenSetBufferEx(SCREEN_DRC,pad_buffer);
 OSScreenEnableEx(SCREEN_TV,true);OSScreenEnableEx(SCREEN_DRC,true);return true;
}
static void screens_finish(void){
 OSScreenEnableEx(SCREEN_TV,false);OSScreenEnableEx(SCREEN_DRC,false);OSScreenShutdown();
 free(tv_buffer);free(pad_buffer);tv_buffer=pad_buffer=NULL;
}
static void rect(OSScreenID screen,int x,int y,int w,int h,uint32_t color){
 int width=screen==SCREEN_TV?1280:854,height=screen==SCREEN_TV?720:480;
 for(int yy=0;yy<h;yy++)for(int xx=0;xx<w;xx++)if(x+xx>=0&&x+xx<width&&y+yy>=0&&y+yy<height)OSScreenPutPixelEx(screen,(uint32_t)(x+xx),(uint32_t)(y+yy),color);
}
static void present(void){DCFlushRange(tv_buffer,tv_bytes);DCFlushRange(pad_buffer,pad_bytes);OSScreenFlipBuffersEx(SCREEN_TV);OSScreenFlipBuffersEx(SCREEN_DRC);}
