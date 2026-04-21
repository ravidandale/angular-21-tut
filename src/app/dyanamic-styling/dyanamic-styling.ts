import { Component } from '@angular/core';

@Component({
  selector: 'app-dyanamic-styling',
  imports: [],
  templateUrl: './dyanamic-styling.html',
  styleUrl: './dyanamic-styling.css',
})
export class DyanamicStyling {
  bgColor="Green";
  fontSize="30";
  headingSizeSmall="25px"
  headingSizeBig="75px"

  zoom=true;

  zoomFunction(){

    this.zoom=!this.zoom
  }


}
