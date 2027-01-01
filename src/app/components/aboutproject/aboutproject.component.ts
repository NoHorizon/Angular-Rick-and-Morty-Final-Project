import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-aboutproject',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './aboutproject.component.html',
  styleUrls: ['./aboutproject.component.css'],
})
export class AboutprojectComponent implements OnInit {
  constructor() {}

  ngOnInit() {}
}
