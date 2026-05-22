import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ValidationError } from '../../../../api-services/models/validation-error';
import { CategorieDtoResponse, ProductDtoRequest } from '../../../../api-services/models';
import { CategoryService, ProductService } from '../../../../api-services/services';
import { ActivatedRoute, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { FloatLabel } from "primeng/floatlabel";
import { FormsModule } from '@angular/forms';
import { Button } from "primeng/button";
import { InputText } from "primeng/inputtext";
import { Select } from "primeng/select";
import { InputNumber } from 'primeng/inputnumber';
import { lastValueFrom } from 'rxjs';

@Component({
  selector: 'app-manage-product',
  imports: [FloatLabel, FormsModule, Button, InputText, Select, InputNumber],
  templateUrl: './manage-product.html',
  styleUrl: './manage-product.scss',
  providers: [MessageService]
})
export class ManageProduct implements OnInit {
  private validationErrors: Array<ValidationError>=[];
productRequest : ProductDtoRequest={
  product_name:'',
  categoryId:'',
  reference:'',
};
protected productId: string | null = null;
categories: CategorieDtoResponse[] = [];
selectedCategory: CategorieDtoResponse | null = null;
constructor(
  private readonly productService: ProductService,
  private readonly router : Router,
  private readonly messageService: MessageService,
  private readonly activetedRoute: ActivatedRoute,
  private readonly cd: ChangeDetectorRef,
  private readonly categoryService: CategoryService
){}  

 async ngOnInit() {
  this.loadCategories();
  this.productId = this.activetedRoute.snapshot.paramMap.get('productId');
  if(this.productId){
    await this.loadProductById();
    this.loadCategories();
  }else{
    this.loadCategories
  }
 }


cancel() {
  this.router.navigate(['app','products']);
}
saveProduct() {
  if(this.productId){
    this.updateProduct();
  }else{
    this.createProduct();
  }
}
createProduct() {
  this.productRequest.categoryId=this.selectedCategory?.id ||'';
  console.log('REQUEST BODY => ', this.productRequest);
  this.productService.createProduct({body:this.productRequest}).subscribe({
    next:()=>{
      this.messageService.add({severity:'success', summary: 'Success', detail: 'Product created successfully'});
      this.router.navigate(['app','products']);
    },
    error:(err)=>{
      console.log('REQUEST BODY => ', this.productRequest);
      const errorResponse =JSON.parse(err.error as string) as {validationErrors: ValidationError[]};
      this.validationErrors = errorResponse.validationErrors || [];
      this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to create product'});
      console.error('Error creating product', err);
    }
  });
}

updateProduct() {
  this.productRequest.categoryId=this.selectedCategory?.id ||'';
  this.productService.updateProduct({body:this.productRequest, 'product-id': this.productId as string}).subscribe({
    next:()=>{
      this.messageService.add({severity:'success', summary: 'Success', detail: 'Product updated successfully'});
      this.router.navigate(['app','products']);
    },
    error:(err)=>{
      const errorResponse =JSON.parse(err.error as string) as {validationErrors: ValidationError[]};
      this.validationErrors = errorResponse.validationErrors || [];
      this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to update product'});
      console.error('Error updating product', err);
    }
  });
}

  getErrorMsg(field: string): string {
  
  return this.validationErrors.find(e=>e.field===field)?.message||'';
}
hasError(field: string): boolean {
  return this.validationErrors.some(e=>e.field === field);
}
private async loadProductById() {
  const response =await lastValueFrom(this.productService.getProductById({'product-id': this.productId as string}));
      this.productRequest = {
        product_name: response.product_name||'',
        description: response.description!,
        categoryId: response.categoryId!,
        reference: response.reference!,
        price: response.price!,
        alerteThresholds: response.alerteThresholds!
      }
      this.cd.detectChanges();
}
private loadCategories() {
  this.categoryService.getAllCategoryId({'page': 0, 'size': 100}).subscribe({
    next:(response)=>{
      console.log('API RESPONSE => ', response);
      this.categories = response.content || [];
      if(this.productId){
        const cat = this.categories.find(c=>c.id === this.productRequest.categoryId);
        this.selectedCategory = cat!;
      }
      this.cd.detectChanges();
    },
    error:(err)=>{
      this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to load categories'});
      console.error('Error loading categories', err);
    }
  });
}

}
