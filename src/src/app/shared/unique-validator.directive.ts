import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { BaseService } from './base.service';
import { Observable, map} from 'rxjs';

export class CustomAsyncValidatorss{
  static uniqueNameValidator(baseService: BaseService , fieldName, urlFragment ): AsyncValidatorFn {
    return (control:AbstractControl<any, any>):
      Observable<ValidationErrors | null> => {
        const name = control.value;
        return baseService.uniqueNameValidator(fieldName, control.value, urlFragment).pipe(
          map((response) => {
            return response.data.length === 0  ?  null : { notUnique: name }
          })
        );
      }
  }
}
