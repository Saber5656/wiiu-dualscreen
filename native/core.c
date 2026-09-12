#include "core.h"
static int xpos=5000, ypos=5000, held=0, presses=0;
static int clamp(int value,int lo,int hi){return value<lo?lo:(value>hi?hi:value);}
void lab_reset(void){xpos=5000;ypos=5000;held=0;presses=0;}
int lab_touch(int x,int y,int down,int valid){
    if(!down){held=0;return 0;}
    if(!valid)return 0;
    if(!held && presses<2147483647)presses++;
    held=1;
    xpos=(clamp(x,0,853)*10000)/853;
    ypos=(clamp(y,0,479)*10000)/479;
    return 1;
}
int lab_x(void){return xpos;}
int lab_y(void){return ypos;}
int lab_down(void){return held;}
int lab_presses(void){return presses;}
