import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Toast } from "primeng/toast";
import { CategorieDtoResponse, PageResponseCategorieDtoResponse } from '../../../api-services/models';
import { TableModule } from "primeng/table";
import { CategoryService } from '../../../api-services/services';
import { MessageService } from 'primeng/api';
import { Button } from "primeng/button";
import { Router } from '@angular/router';

@Component({
  selector: 'app-category-list',
  imports: [Toast, TableModule, Button],
  templateUrl: './category-list.html',
  styleUrl: './category-list.scss',
  providers: [MessageService]
})
export class CategoryList implements OnInit {

  protected categories: CategorieDtoResponse[]=[];
  private categoryPage: PageResponseCategorieDtoResponse={};
  ngOnInit() {
    this.loadCategories();
  }

  constructor(
            private readonly router : Router,
            private cd:ChangeDetectorRef,
            private messageService: MessageService,
            private categoryService: CategoryService) {}
  loadCategories() {
    this.categoryService.getAllCategoryId({page: 0, size: 10}).subscribe({
      next:(response)=>{
        this.categoryPage=response;
        this.categories=[...response.content || []] ;
        this.cd.detectChanges();
      },error:(err)=>{
        this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to load categories'});
      }
    });
  }

  addCategory() {
    this.router.navigate(['/app/manage-category']);
}

editCategory(id: string) {
 this.router.navigate(['/app/manage-category', id]);
}


  deleteCategory(id: string) {
throw new Error('Method not implemented.');
}

}
