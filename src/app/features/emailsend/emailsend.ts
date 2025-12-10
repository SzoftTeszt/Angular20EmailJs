import { Component, inject } from '@angular/core';
import { Email } from '../../shared/services/email';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-emailsend',
  imports: [FormsModule],
  templateUrl: './emailsend.html',
  styleUrl: './emailsend.css',
})
export class Emailsend {
  private emailService= inject(Email)

  sending= this.emailService.sending;
  success = this.emailService.success;
  error = this.emailService.error;

  form={
    name:'',
    toemail:'',
    message:''
  }


  async send(){
    //validáció
    await this.emailService.sendMail(this.form)
    if (this.success()){
      this.form={
        name:'',
        toemail:'',
        message:''
      }
    }
  }
}
