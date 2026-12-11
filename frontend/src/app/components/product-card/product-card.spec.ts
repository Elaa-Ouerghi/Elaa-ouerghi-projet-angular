import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductCard } from './product-card';

describe('ProductCard', () => {
  let fixture: ComponentFixture<ProductCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductCard);
    fixture.componentInstance.product = { id: 1, title: 'Vase', price: 45, artisanId: 1 };
    fixture.detectChanges();
  });

  it('should display the title and the formatted price', () => {
    const text = fixture.nativeElement.textContent;
    expect(text).toContain('Vase');
    expect(text).toContain('45,00 TND');
  });

  it('should emit the product id when the button is clicked', () => {
    let emitted: number | undefined;
    fixture.componentInstance.selected.subscribe((id: number) => (emitted = id));

    fixture.nativeElement.querySelector('button').click();

    expect(emitted).toBe(1);
  });
});