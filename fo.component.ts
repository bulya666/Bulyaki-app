import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-fo',
  standalone: true,
  imports: [NgFor, CommonModule],
  templateUrl: './fo.component.html',
  styleUrl: './fo.component.css'
})
export class FoComponent {
    orszagok = [
    { name: 'Magyarország', capital: 'Budapest', pop: 9_700_000 },
    { name: 'Németország', capital: 'Berlin', pop: 83_000_000 },
    { name: 'Franciaország', capital: 'Párizs', pop: 67_000_000 },
    { name: 'Olaszország', capital: 'Róma', pop: 60_000_000 },
    { name: 'Spanyolország', capital: 'Madrid', pop: 47_000_000 },
  ];
}
