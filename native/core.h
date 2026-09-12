#ifndef SABER_DUAL_CORE_H
#define SABER_DUAL_CORE_H
/* Freestanding core, shared by host C tests, WASM and Wii U. No device addresses. */
void lab_reset(void);
int lab_touch(int x, int y, int down, int valid);
int lab_x(void);
int lab_y(void);
int lab_down(void);
int lab_presses(void);
#endif
