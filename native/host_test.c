#include "core.h"
#include <assert.h>
#include <limits.h>
#include <stdio.h>
int main(void){
 lab_reset();assert(lab_x()==5000);assert(lab_presses()==0);
 assert(lab_touch(853,479,1,1)==1);assert(lab_x()==10000);assert(lab_y()==10000);assert(lab_presses()==1);
 lab_touch(10,10,1,1);assert(lab_presses()==1);
 lab_touch(10,10,0,1);lab_touch(0,0,1,1);assert(lab_presses()==2);assert(lab_x()==0);
 lab_touch(500,500,1,0);assert(lab_x()==0);
 lab_touch(INT_MAX,INT_MIN,1,1);assert(lab_x()==10000);assert(lab_y()==0);
 lab_reset();assert(!lab_down());puts("PASS: core coordinate/edge/press/release/invalid/overflow/reset");return 0;
}
