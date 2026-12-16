import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '@products/service/products.service';
import { ProductCarousel } from '@products/components/product-carousel/product-carousel';

@Component({
  selector: 'app-product-page',
  imports: [ProductCarousel],
  templateUrl: './product-page.html',
})
export class ProductPage {
activateRouter = inject(ActivatedRoute);
productService = inject(ProductsService);

producIdtdSlug = this.activateRouter.snapshot.params['idSlug'];



productResource = rxResource({
  params: () => ({ idSlug: this.producIdtdSlug }),
  stream: ({ params }) => {
    return this.productService.getProductByIdSlug(params.idSlug);
  },
});


}
