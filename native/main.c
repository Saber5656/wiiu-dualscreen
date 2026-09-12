/* Wii U hardware adapter. Source authored against wut APIs; target build/boot not verified here. */
#include "screens.h"
#include "core.h"
int main(void){
 WHBProcInit();if(!screens_init()){WHBProcShutdown();return 1;}lab_reset();
 while(WHBProcIsRunning()){
  /* No HOME background rendering. Test foreground transitions locally before long sessions. */
  if(!ProcUIInForeground()){OSSleepTicks(OSMillisecondsToTicks(20));continue;}
  VPADStatus status={0};VPADReadError error=VPAD_READ_SUCCESS;
  int32_t n=VPADRead(VPAD_CHAN_0,&status,1,&error);
  if(n>0 && error==VPAD_READ_SUCCESS){
   if(status.trigger & VPAD_BUTTON_PLUS)break;
   if(status.trigger & VPAD_BUTTON_B)lab_reset();
   VPADTouchData touch={0};
   VPADGetTPCalibratedPointEx(VPAD_CHAN_0,VPAD_TP_854X480,&touch,&status.tpNormal);
   lab_touch((int)touch.x,(int)touch.y,touch.touched!=0,touch.validity==VPAD_VALID);
  }else if(error==VPAD_READ_INVALID_CONTROLLER){lab_touch(0,0,0,1);}
  OSScreenClearBufferEx(SCREEN_TV,0x142B4200);OSScreenClearBufferEx(SCREEN_DRC,0x24483800);
  OSScreenPutFontEx(SCREEN_TV,2,1,"SABER / TV WORLD");
  OSScreenPutFontEx(SCREEN_DRC,1,1,"GAMEPAD / TOUCH CONTROLLER");
  OSScreenPutFontEx(SCREEN_DRC,1,2,"Touch to move. B: reset  PLUS: exit");
  rect(SCREEN_TV,lab_x()*(1280-32)/10000,lab_y()*(720-32)/10000,32,32,0xF3C87500);
  rect(SCREEN_DRC,lab_x()*(854-20)/10000,lab_y()*(480-20)/10000,20,20,0xA7E5CF00);
  char label[96];snprintf(label,sizeof(label),"x:%d y:%d presses:%d",lab_x(),lab_y(),lab_presses());
  OSScreenPutFontEx(SCREEN_DRC,1,14,label);present();OSSleepTicks(OSMillisecondsToTicks(16));
 }
 screens_finish();WHBProcShutdown();return 0;
}
