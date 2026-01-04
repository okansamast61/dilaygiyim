'use client'

import { Fragment } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'

interface MobileFilterSheetProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileFilterSheet({ isOpen, onClose }: MobileFilterSheetProps) {
  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog onClose={onClose} className="relative z-50 lg:hidden">
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        </Transition.Child>

        <div className="fixed inset-x-0 bottom-0">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="translate-y-full"
            enterTo="translate-y-0"
            leave="ease-in duration-200"
            leaveFrom="translate-y-0"
            leaveTo="translate-y-full"
          >
            <Dialog.Panel className="bg-white rounded-t-3xl shadow-xl max-h-[80vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between z-10">
                <h2 className="text-lg font-semibold">Filtrele</h2>
                <button
                  onClick={onClose}
                  className="p-2 -mr-2"
                  aria-label="Kapat"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              <div className="p-4 space-y-6">
                {/* Size Filter */}
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Beden</h3>
                  <div className="flex flex-wrap gap-2">
                    {['XL', '2XL', '3XL', '4XL', '5XL'].map((size) => (
                      <button
                        key={size}
                        className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:border-red-500 hover:text-red-600"
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Fiyat</h3>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded" />
                      <span className="ml-2 text-sm">0₺ - 500₺</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded" />
                      <span className="ml-2 text-sm">500₺ - 1000₺</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded" />
                      <span className="ml-2 text-sm">1000₺ - 2000₺</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded" />
                      <span className="ml-2 text-sm">2000₺ ve üzeri</span>
                    </label>
                  </div>
                </div>

                {/* Color Filter */}
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Renk</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Siyah', 'Beyaz', 'Kırmızı', 'Mavi', 'Yeşil'].map((color) => (
                      <button
                        key={color}
                        className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:border-red-500 hover:text-red-600"
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <button
                    onClick={onClose}
                    className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700"
                  >
                    Filtreleri Uygula
                  </button>
                  <button
                    onClick={onClose}
                    className="w-full mt-2 text-gray-600 py-2 text-sm"
                  >
                    Filtreleri Temizle
                  </button>
                </div>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  )
}

