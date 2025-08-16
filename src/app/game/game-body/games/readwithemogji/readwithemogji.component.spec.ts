import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReadwithemogjiComponent } from './readwithemogji.component';

describe('ReadwithemogjiComponent', () => {
  let component: ReadwithemogjiComponent;
  let fixture: ComponentFixture<ReadwithemogjiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReadwithemogjiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReadwithemogjiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
