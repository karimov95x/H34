import { IsEmail, IsNotEmpty, IsString, MaxLength, Min, MinLength } from "class-validator";


export class RegisterRequest{
    @IsEmail({}, { message: 'Неправильный формат email' })
    @IsNotEmpty({ message: 'Email не должен быть пустым' })
    @IsString({ message: 'Email должен быть строкой' })
    email: string;

    @IsNotEmpty({ message: 'Имя не должно быть пустым' })
    @IsString({ message: 'Имя должно быть строкой' })
    @MinLength(2, { message: 'Имя должно быть не менее 2 символов ' })
    @MaxLength(100, { message: 'Имя не должно превышать 100 символов' })
    name: string;    
    
    @IsNotEmpty({ message: 'Пароль не должен быть пустым' })
    @IsString({ message: 'Пароль должен быть строкой' })
    @MinLength(6, { message: 'Пароль должен быть не менее 6 символов' })
    @MaxLength(50, { message: 'Пароль не должен превышать 50 символов' })
    password: string;
}