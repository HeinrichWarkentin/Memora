import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Read3timesComponent } from './read3times.component';

describe('Read3timesComponent', () => {
  let component: Read3timesComponent;
  let fixture: ComponentFixture<Read3timesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Read3timesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Read3timesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
