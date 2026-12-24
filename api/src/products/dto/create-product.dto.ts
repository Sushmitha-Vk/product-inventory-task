// TODO (you implement): define and VALIDATE the create payload with class-validator.
// Example decorators: @IsString() @Length() @IsNumber() @Min() @IsEnum() @IsOptional()
// plus @ApiProperty() from @nestjs/swagger so it shows in Swagger.
//

import {
  IsNotEmpty,
  Min,
  Length,
  Matches,
  IsInt,
  IsNumber,
  IsString,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

// Add fields for: name, sku, category, price, quantity
export class CreateProductDto {
  // TODO: add validated fields here


  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @Length(2, 120)
  name!: string;

  @ApiProperty()
  @IsString()
  @Matches(/^[A-Z0-9-]{4,20}$/)
  sku!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  category!: string;



  @ApiProperty()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  price!: number;

  @ApiProperty()
  @IsInt()
  @Min(0)
  quantity!: number;
}
