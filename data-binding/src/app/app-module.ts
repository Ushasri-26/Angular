import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
// import { provideHttpClient ,withFetch} from '@angular/common/http';
 
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { StudentList } from './student-list/student-list';
import { StudentDetail } from './student-detail/student-detail';
@NgModule({
  declarations: [
    App,
    StudentList,
    StudentDetail
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideClientHydration(withEventReplay()),
    // provideHttpClient(withFetch())

  ],
  bootstrap: [App]
})
export class AppModule { }
