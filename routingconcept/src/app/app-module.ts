import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { App } from './app';
import { FormsModule , ReactiveFormsModule} from '@angular/forms';
import { TemplateForm } from './template-form/template-form';
import { ReactiveForm } from './reactive-form/reactive-form';
import { Formbuilder } from './formbuilder/formbuilder';
import { Formarray } from './formarray/formarray';
@NgModule({
  declarations: [
    App,
    TemplateForm,
    ReactiveForm,
    Formbuilder,
    Formarray
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App]
})
export class AppModule { }
