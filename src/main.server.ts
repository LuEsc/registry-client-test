import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { mainConfig } from './main';

const bootstrap = () => bootstrapApplication(AppComponent, mainConfig);

export default bootstrap;
