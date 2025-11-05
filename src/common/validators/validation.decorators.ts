import {
  IsString as ClassValidatorIsString,
  IsNotEmpty as ClassValidatorIsNotEmpty,
  IsOptional as ClassValidatorIsOptional,
  IsNumber as ClassValidatorIsNumber,
  Min as ClassValidatorMin,
  IsArray as ClassValidatorIsArray,
  ValidateNested as ClassValidatorValidateNested,
  ArrayMinSize as ClassValidatorArrayMinSize,
  ValidationOptions,
} from 'class-validator';

export function IsString(validationOptions?: ValidationOptions) {
  return ClassValidatorIsString(validationOptions);
}

export function IsNotEmpty(validationOptions?: ValidationOptions) {
  return ClassValidatorIsNotEmpty(validationOptions);
}

export function IsOptional(validationOptions?: ValidationOptions) {
  return ClassValidatorIsOptional(validationOptions);
}

export function IsNumber(options?: any, validationOptions?: ValidationOptions) {
  return ClassValidatorIsNumber(options, validationOptions);
}

export function Min(min: number, validationOptions?: ValidationOptions) {
  return ClassValidatorMin(min, validationOptions);
}

export function IsArray(validationOptions?: ValidationOptions) {
  return ClassValidatorIsArray(validationOptions);
}

export function ValidateNested(validationOptions?: ValidationOptions) {
  return ClassValidatorValidateNested(validationOptions);
}

export function ArrayMinSize(
  min: number,
  validationOptions?: ValidationOptions,
) {
  return ClassValidatorArrayMinSize(min, validationOptions);
}
