import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Read3distractionComponent } from './read3distraction.component';

describe('Read3distractionComponent', () => {
  let component: Read3distractionComponent;
  let fixture: ComponentFixture<Read3distractionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Read3distractionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Read3distractionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
