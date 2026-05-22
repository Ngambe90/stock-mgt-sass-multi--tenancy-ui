import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { FloatLabel } from "primeng/floatlabel";
import { ValidationError } from '../../../../api-services/models/validation-error';
import { CategorieDtoRequest } from '../../../../api-services/models';
import { FormsModule } from '@angular/forms';
import { Button } from "primeng/button";
import { InputText } from 'primeng/inputtext';
import { CategoryService } from '../../../../api-services/services';
import { ActivatedRoute, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ErrorResponse } from '../../../../api-services/models/error-response';

@Component({
  selector: 'app-manage-category',
  imports: [FloatLabel, FormsModule, Button, InputText],
  templateUrl: './manage-category.html',
  styleUrl: './manage-category.scss',
  providers: [MessageService]
})
export class ManageCategory implements OnInit {

private validationErrors: Array<ValidationError>=[];
categoryRequest : CategorieDtoRequest={categorieName:'',description:''};
protected categoryId: string | null = null;
constructor(
  private readonly categorSevice:CategoryService,
  private readonly router : Router,
  private readonly messageService: MessageService,
  private readonly activetedRoute: ActivatedRoute,
  private readonly cd: ChangeDetectorRef
){}  

 ngOnInit() {
  this.categoryId = this.activetedRoute.snapshot.paramMap.get('categoryId');
  if(this.categoryId){
    this.loadCategoryById();
  }
 }


cancel() {
  this.router.navigate(['app','categories']);
}
saveCategory() {
  if(this.categoryId){
    this.updateCategory();
  }else{
    this.createCategory();
  }
}
createCategory() {
  this.categorSevice.createCategory({body:this.categoryRequest}).subscribe({
    next:()=>{
      this.messageService.add({severity:'success', summary: 'Success', detail: 'Category created successfully'});
      this.router.navigate(['app','categories']);
    },
    error:(err)=>{
      const errorResponse =JSON.parse(err.error as string) as {validationErrors: ValidationError[]};
      this.validationErrors = errorResponse.validationErrors || [];
      this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to create category'});
      console.error('Error creating category', err);
    }
  });
}

updateCategory() {
  this.categorSevice.updateCategory({body:this.categoryRequest, 'categorie-id': this.categoryId as string}).subscribe({
    next:()=>{
      this.messageService.add({severity:'success', summary: 'Success', detail: 'Category updated successfully'});
      this.router.navigate(['app','categories']);
    },
    error:(err)=>{
      const errorResponse =JSON.parse(err.error as string) as {validationErrors: ValidationError[]};
      this.validationErrors = errorResponse.validationErrors || [];
      this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to update category'});
      console.error('Error updating category', err);
    }
  });
}

  getErrorMsg(username: string): string {
  
  return this.validationErrors.find(e=>e.field===username)?.message||'';
}
hasError(username: string): boolean {
  return this.validationErrors.some(e=>e.field === username);
}
private loadCategoryById() {
  this.categorSevice.getCategoryId({'categorie-id': this.categoryId as string}).subscribe({
    next:(response)=>{
      console.log('API RESPONSE => ', response);
      this.categoryRequest = {
        categorieName: response.categorieName!,
        description: response.description
      }
      this.cd.detectChanges();
    },
    error:(err)=>{
      this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to load category'});
      console.error('Error loading category', err);
    }
  });
}
}
