import { Injectable, signal } from '@angular/core';
import emailjs, { type EmailJSResponseStatus } from '@emailjs/browser';

@Injectable({
  providedIn: 'root',
})
export class Email {
  private readonly serviceId="service_a8qdlgo"
  private readonly templateId="template_p3vkujk"
  private readonly publicKey="GOjvpTpQDa7TBQwHA"

  private readonly defaultParams ={
    name:"Valaki(name)",
    fromname:"PróbaNév (fromname)",
    title:"Próba email (title)",
    message:"Üzenet neked! (message)",
    email:"",
    toemail:"",
    bcc:"",
    cc:""
  }

  private _sending = signal(false)
  private _success = signal<boolean | null>(null)
  private _error = signal<string | null>(null)

  sending = this._sending.asReadonly()
  success = this._success.asReadonly()
  error = this._error.asReadonly()


  async sendMail(overrides:any={}){
    this._sending.set(true)
    this._success.set(null)
    this._error.set(null)
    
    const params ={
      ...this.defaultParams,
      ...overrides
    }

    console.log(params)

    try {
        const response:EmailJSResponseStatus = await emailjs.send(
          this.serviceId,
          this.templateId,
          params,
          {
            publicKey:this.publicKey
          }
        );
        console.log("email SUCCESS", response.status, response.text)
        this._success.set(true)
    }
    catch (err:any){
      console.error("email FAILED ", err)
      this._success.set(false);
      this._error.set(err?.text ?? "Ismertetlen hiba az email küldésekor")
    }
    finally{
      this._sending.set(false)
    }
  }

}
