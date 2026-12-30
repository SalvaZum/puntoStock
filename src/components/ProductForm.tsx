import { useHandleAddProduct } from "../hooks/useHandleAddProduct.tsx"
import { ActionType } from "../types.ts"
import { Scanner } from "./Scanner.tsx"
import { useScannUtils } from "../hooks/useScannerUtils.tsx"
import { useProductActions } from "../hooks/useProductActions.tsx"
import { useFiltersProduct } from "../hooks/useFilterProducts.tsx"
import { useHandleSaleOfProduct } from "../hooks/useHandleSaleOfProduct.tsx"
import { ButtonSelectorAction } from "./ButtonSelectorAction.tsx"
import { EntryProductForm } from "./EntryProductForm.tsx"
import { SellCart } from "./SellCart.tsx"
import { SellProductForm } from "./SellProductForm.tsx"

export function ProductForm(){
    const { listOfProducts } = useProductActions()
    const { handleSubmit, action, setAction} = useHandleAddProduct()
    const sale = useHandleSaleOfProduct()
    const { sortedProduct: productsToSell, filterProducts, input, setInput } = useFiltersProduct({ listOfProducts })
    const { scan, setScan, fetchProductsByCode, inputRef, nameRef } = useScannUtils({ setInput })
    
    const isEntry = action === ActionType.ENTRY
    const handleSelector = (value: ActionType)=>()=>{ setAction(value) }

    return ( 
        <section className="flex my-2">
            <form className="w-full box-border max-w-full" onSubmit={(event)=>handleSubmit(event)}>
                <ButtonSelectorAction isEntry={isEntry} handleSelector={handleSelector} />                

                <div className='flex flex-col md:flex-row'>
                    <div className='w-full flex flex-col bg-white border border-gray-300 rounded-2xl p-3 gap-4'>
                            { isEntry && (
                                <EntryProductForm 
                                    isEntry={isEntry} 
                                    nameRef={nameRef} 
                                    inputRef={inputRef} 
                                    scan={scan} 
                                    setScan={setScan}
                                /> 
                                )
                            }
                            { !isEntry && (
                                <SellProductForm 
                                    input={input}
                                    filterProducts={filterProducts}
                                    productsToSell={productsToSell}
                                    addToCart={sale.addToCart}
                                    inputRef={inputRef}
                                    setScan={setScan}
                                    scan={scan}
                                />
                            )}
                    </div>

                    {!isEntry && (
                        <SellCart 
                            cart={sale.cart}
                            handleSumQuantity={sale.handleSumQuantity}
                            handleSubQuantity={sale.handleSubQuantity}
                            deleteFromCart={sale.deleteFromCart}
                            method={sale.method}
                            setMethod={sale.setMethod}
                            saleCart={sale.saleCart}
                            isSelling={sale.isSelling}
                            total={sale.total}
                        />
                    )}
                </div>
            </form>
            {scan && (
                <Scanner setScan={setScan} onScan={fetchProductsByCode} />
            )}
        </section>
    )
}
