import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { PageResponseProductDtoResponse, PageResponseStockMvtDtoResponse, ProductDtoResponse, StockMvtDtoRequest, StockMvtDtoResponse } from '../../../api-services/models';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ProductService, StockMvtService } from '../../../api-services/services';
import { Button } from "primeng/button";
import { TableModule } from "primeng/table";
import { Toast } from "primeng/toast";
import { Dialog } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { Select } from "primeng/select";


@Component({
  selector: 'app-stock-mvt',
  imports: [Button, TableModule, Toast, Dialog, InputTextModule, FormsModule, Select],
  templateUrl: './stock-mvt.html',
  styleUrl: './stock-mvt.scss',
  providers:[MessageService]
})
export class StockMvt implements OnInit {



  protected products: ProductDtoResponse[]=[];
  private productPage: PageResponseProductDtoResponse={};
  protected mvtStocks: StockMvtDtoResponse[]=[];
  protected stockMvtsPage: PageResponseStockMvtDtoResponse={};
  protected selectedProduct: ProductDtoResponse | null={};
  protected stockMvtRequest: StockMvtDtoRequest={
    dateMvt: '',
    productId: '',
    typeMvt: 'IN'
  }
  typeMvt:string[]=['IN', 'OUT'];
  selectedType:string="IN";
  private stockMvtId: string | null=null;
 
  visible: boolean=false;
  ngOnInit() {
   
    this.loadProducts();
   
  }

  constructor(
            private readonly router : Router,
            private cd:ChangeDetectorRef,
            private messageService: MessageService,
            private productService: ProductService,
            private stockMvtService: StockMvtService,
            ) {}
            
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

  addStockMvt() {
    this.visible=true;
}
 loadStockMvtsByProductId(product:ProductDtoResponse){
  this.selectedProduct=product
  if(this.selectedProduct){
    this.stockMvtService.getAllStockMvtsByProductId({'product-id':product.id as string, page: 0, size: 10}).subscribe({
    next:(response)=>{
      this.stockMvtsPage=response;
      this.mvtStocks=[...response.content || []] ;
      this.cd.detectChanges();
    },
    error:(err)=>{
      this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to load stock movements for the selected product'});
    }
  });

  }
  
}

saveStockMvt() {
  if(this.stockMvtId){
    this.updateStockMvts();
  }else{
  this.createStockMvts();
  }
}
private updateStockMvts(){
  //@ts-ignore
  this.stockMvtRequest.typeMvt=this.selectedType;
  this.stockMvtRequest.productId=this.selectedProduct?.id as string;
  console.log("REQUEST => ", this.stockMvtRequest);
  this.stockMvtService.updateStockMvt({body: this.stockMvtRequest, 'stockmvt-id': this.stockMvtId as string}).subscribe({
    next:(response)=>{
      console.log("API RESPONSE UPDATE=> ", response);
      this.messageService.add({severity:'success', summary: 'Success', detail: 'Stock movement updated successfully'});
      this.visible=false;
      this.loadStockMvtsByProductId(this.selectedProduct as ProductDtoResponse);
      this.stockMvtRequest={
        dateMvt: '',
        productId: '',
        typeMvt: 'IN'
      }
    },
    error:(err)=>{
      console.log("API RESPONSE UPDATE ERROR=> ", err.error);
      this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to update stock movement'});
    }
  });
}
private createStockMvts(){
  //@ts-ignore
  this.stockMvtRequest.typeMvt=this.selectedType;
  this.stockMvtRequest.productId=this.selectedProduct?.id as string;
  console.log("REQUEST => ", this.stockMvtRequest);
  this.stockMvtService.createStockMvt({body: this.stockMvtRequest}).subscribe({
    next:(response)=>{
      console.log("API RESPONSE SAVE=> ", response);
      this.messageService.add({severity:'success', summary: 'Success', detail: 'Stock movement created successfully'});
      this.visible=false;
      this.loadStockMvtsByProductId(this.selectedProduct as ProductDtoResponse);
      this.stockMvtRequest={
        dateMvt: '',
        productId: '',
        typeMvt: 'IN'
      }
    },
    error:(err)=>{
      console.log("API RESPONSE SAVE ERROR=> ", err.error);
      this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to create stock movement'});
    }
  });
}

deleteStockMvt(_t48: any) {
throw new Error('Method not implemented.');
}
editStockMvt(stockMvt: StockMvtDtoResponse) {
  this.stockMvtRequest={
    dateMvt: '',
    productId: this.selectedProduct?.id as string,
    qunatity: stockMvt.qunatity,
    typeMvt: stockMvt.typeMvt as 'IN' | 'OUT',
    comment: stockMvt.comment,
  }
  this.stockMvtId=stockMvt.id as string;
  this.visible=true;
}
}
