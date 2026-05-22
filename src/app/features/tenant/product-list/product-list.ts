import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Toast } from "primeng/toast";
import { Button } from "primeng/button";
import { TableModule } from "primeng/table";
import { ProductService } from '../../../api-services/services';
import { PageResponseProductDtoResponse, ProductDtoResponse } from '../../../api-services/models';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  imports: [Toast, Button, TableModule,CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
  providers: [MessageService]
})
export class ProductList implements OnInit {

  protected products: ProductDtoResponse[]=[];
  private productPage: PageResponseProductDtoResponse={};
  ngOnInit() {
    this.loadProducts();
  }

  constructor(
            private readonly router : Router,
            private cd:ChangeDetectorRef,
            private messageService: MessageService,
            private productService: ProductService) {}
            
  loadProducts() {
    this.productService.getAllProducts({page: 0, size: 10}).subscribe({
      next:(response)=>{
        console.log("API RESPONSE => ", response);
        this.productPage=response;
        this.products=[...response.content || []] ;
        this.cd.detectChanges();
      },error:(err)=>{
        this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to load products'});
      }
    });
  }

  addProduct() {
    this.router.navigate(['/app/manage-product']);
}

editProduct(id: string) {
 this.router.navigate(['/app/manage-product', id]);
}


  deleteProduct(id: string) {
throw new Error('Method not implemented.');
}

}
