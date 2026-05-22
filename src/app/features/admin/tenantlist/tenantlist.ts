import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Table, TableModule } from 'primeng/table';
import { PageResponseTenantResponse, TenantResponse } from '../../../api-services/models';
import { TenantService } from '../../../api-services/services';
import { MessageService } from 'primeng/api';
import { Toast } from "primeng/toast";

@Component({
  selector: 'app-tenantlist',
  imports: [TableModule, Toast],
  templateUrl: './tenantlist.html',
  styleUrl: './tenantlist.scss',
  providers: [MessageService]
})
export class Tenantlist implements OnInit {
  protected tenants: TenantResponse[]=[];
  private tenantPage:PageResponseTenantResponse={};

  constructor(
                private tenantService: TenantService,
                private messageService: MessageService,
                private cd:ChangeDetectorRef
              ) {}

  ngOnInit() {
    this.loadTenants();
  }

  loadTenants() {
    this.tenantService.findAllTenants({page: 0, size: 10}).subscribe({
      next:(response)=>{
        this.tenantPage=response;
        this.tenants=response.content || [];
        this.cd.detectChanges();
      },error:(err)=>{
        this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to load tenants'});
      }
    });
  }

  activateTenant(tenantId: string) {
    this.tenantService.activate({'tenant-id': tenantId}).subscribe({
      next:()=>{
        this.messageService.add({severity:'success', summary: 'Success', detail: 'Tenant activated successfully'});
        this.loadTenants();

      },
      error:()=>{
        this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to activate tenant'});
      }
    });
  }

  approuveTenant(tenantId: string) {
    this.tenantService.approuve({'tenant-id': tenantId}).subscribe({
      next:()=>{
        this.messageService.add({severity:'success', summary: 'Success', detail: 'Tenant approved successfully'});
        this.loadTenants();

      },
      error:()=>{
        this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to approve tenant'});
      }
    });
  }
  suspendTenant(tenantId: string) {
    this.tenantService.suspendTenant({'tenant-id': tenantId}).subscribe({
      next:()=>{
        this.messageService.add({severity:'success', summary: 'Success', detail: 'Tenant suspended successfully'});
        this.loadTenants();
      },
      error:()=>{
        this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to suspend tenant'});
      }
    });
 }
deactivateTenant(tenantId: string) {
  this.tenantService.deactivate({'tenant-id': tenantId}).subscribe({
    next:()=>{
      this.messageService.add({severity:'success', summary: 'Success', detail: 'Tenant deactivated successfully'});
      this.loadTenants();

    },
    error:()=>{
      this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to deactivate tenant'});
    }
  });
 }
}
