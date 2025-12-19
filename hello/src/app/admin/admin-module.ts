import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Admin } from './admin/admin';
import { AdminRoutingModule } from './admin-routing-module';
import { RouterModule, Routes } from '@angular/router';
@NgModule({
  declarations: [
    Admin
  ],
  imports: [
    CommonModule,
    AdminRoutingModule
  ]
})
export class AdminModule { }
