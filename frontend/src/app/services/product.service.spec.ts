import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ProductService } from './product.service';

describe('ProductService', () => {
  let service: ProductService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ProductService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should load products into the signal', () => {
    service.load();

    const req = http.expectOne('http://localhost:5000/api/products');
    expect(req.request.method).toBe('GET');
    req.flush([{ id: 1, title: 'Vase', price: 45, artisanId: 1 }]);

    expect(service.products().length).toBe(1);
    expect(service.products()[0].title).toBe('Vase');
  });

  it('should remove a product from the signal after delete', () => {
    service.products.set([{ id: 1, title: 'Vase', price: 45, artisanId: 1 }]);

    service.delete(1).subscribe();

    const req = http.expectOne('http://localhost:5000/api/products/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);

    expect(service.products().length).toBe(0);
  });
});