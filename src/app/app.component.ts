import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { CustomRegex } from './validator/validator';
import { EmpIdValidators } from './validation/validation';
import { countries } from './const/contry';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
 
  title = 'reactiveFormTest';
  signUpForm!:FormGroup;
  genderArr:string[]=['Female', "Male", "Other"];
  countryArr=countries;

   ngOnInit(): void {
    this.createForm()

     this.f['currentAddress'].valueChanges
       .subscribe(res=>{
         console.log(res)

        if(this.f['currentAddress'].valid){
          this.f['isAddSame'].enable()
        }else{
           this.f['isAddSame'].disable()
          this.f['isAddSame'].reset()
        }
       })



       this.f['isAddSame'].valueChanges
         .subscribe(val=>{
           console.log(val)
           if(val){
            let currentAdd=this.f['currentAddress'].value
              this.f['permanantAddress'].patchValue(currentAdd)
              this.f['permanantAddress'].disable()
           }else{
             this.f['permanantAddress'].reset()
              this.f['permanantAddress'].enable()
           }
         })
  }

  createForm(){
     this.signUpForm=new FormGroup({
      userName:new FormControl(null,[Validators.required,
        Validators.minLength(5), 
        Validators.pattern(CustomRegex.username), 
        Validators.maxLength(10)]),
       email:new FormControl(null,[Validators.required,
        Validators.pattern(CustomRegex.email)
       ]),
       empId:new FormControl(null,[Validators.required, EmpIdValidators.isEmpIdValid]),
       gender:new FormControl(null),
       skills:new FormArray([
        new FormControl("html", [Validators.required])
       ]),

       currentAddress:new FormGroup({
          country:new FormControl(null, [Validators.required]),
          state:new FormControl(null, [Validators.required]),
          city:new FormControl(null, [Validators.required]),
          zipCode:new FormControl(null, [Validators.required])
       }),
        permanantAddress:new FormGroup({
          country:new FormControl(null, [Validators.required]),
          state:new FormControl(null, [Validators.required]),
          city:new FormControl(null, [Validators.required]),
          zipCode:new FormControl(null, [Validators.required])
       }),
       isAddSame:new FormControl({
         value:false, disabled:true
       })

    })
  }

  get f(){
    return this.signUpForm.controls;
  }

  get skillArr(){
    return this.f['skills'] as FormArray
  }



  onSignUp(){
    console.log(this.signUpForm)
  }

  addSkill(){
     if(this.skillArr.valid){
         let fControl= new FormControl(null,[Validators.required]);
        this.skillArr.push(fControl)
     }
   
  }

  onSkillRemove(i:number){
     console.log(i)
     this.skillArr.removeAt(i)
  }


}
