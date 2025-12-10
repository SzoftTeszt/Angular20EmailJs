import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Emailsend } from './emailsend';

describe('Emailsend', () => {
  let component: Emailsend;
  let fixture: ComponentFixture<Emailsend>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Emailsend]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Emailsend);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
