import { AbstractControl, ValidationErrors } from "@angular/forms";

  export class EmpIdValidators{

    static isEmpIdValid (control:AbstractControl):null|ValidationErrors{
         let val =control.value as string;
         if(val){
            return null
         }

         let regExp=/^[A-Z]|d{3}$/


         let isValid=regExp.test(val)

         if(isValid){
            return null
         }else{
            return{
                inValidEmpId:`Employe Id must stat with one capital alphabet and end with 3 number`
            }
         }
    }
  }