import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { App} from './app';
import { AppRoutingModule } from './app-routing-module';
import { Home } from './home/home';
@NgModule({
  declarations: [
    App,
    Home
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule {}
