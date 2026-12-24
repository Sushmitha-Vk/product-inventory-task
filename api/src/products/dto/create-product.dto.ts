// TODO (you implement): define and VALIDATE the create payload with class-validator.
// Example decorators: @IsString() @Length() @IsNumber() @Min() @IsEnum() @IsOptional()
// plus @ApiProperty() from @nestjs/swagger so it shows in Swagger.
//

import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty } from "class-validator/types/decorator/common/IsNotEmpty";
import { Min } from "class-validator/types/decorator/number/Min";
import { Length } from "class-validator/types/decorator/string/Length";
import { Matches } from "class-validator/types/decorator/string/Matches";
import { IsInt } from "class-validator/types/decorator/typechecker/IsInt";
import { IsNumber } from "class-validator/types/decorator/typechecker/IsNumber";
import { IsString } from "class-validator/types/decorator/typechecker/IsString";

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
