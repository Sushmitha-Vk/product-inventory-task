import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';

// PartialType makes every field optional for PATCH updates.
export class UpdateProductDto extends PartialType(CreateProductDto) {}
