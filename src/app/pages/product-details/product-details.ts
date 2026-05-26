import { ChangeDetectorRef, Component } from '@angular/core';
import { FakeApi } from '../../fake-api';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {

  productdetails:any;
  id:any;
  constructor(private api: FakeApi,private cdr: ChangeDetectorRef,private route: ActivatedRoute) {}

  ngOnInit(){
    this.id=this.route.snapshot.paramMap.get('id');
    this.api.getFakeProductById (this.id).subscribe((res: any) =>{
      this.productdetails = res;
      this.cdr.detectChanges();
    });
  }
}
