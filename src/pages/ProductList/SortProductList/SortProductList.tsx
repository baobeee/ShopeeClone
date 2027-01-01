export default function SortProductList() {
  return (
    <div className='bg-gray-300/40 py-4 px-3'>
      {/* content */}
      <div className='flex flex-wrap items-center justify-between gap-2'>
        <div className='flex items-center flex-wrap gap-2'>
          <div className=''>Sắp xếp theo</div>
          <button className='bg-orange text-sm text-white h-8 px-4 capitalize hover:bg-orange/80 text-center'>
            Phổ biến
          </button>
          <button className='bg-white text-black text-sm h-8 px-4 capitalize hover:bg-slate-100 text-center'>
            Mới nhất
          </button>
          <button className='bg-white text-black text-sm h-8 px-4 capitalize hover:bg-slate-100 text-center'>
            Bán chạy
          </button>
          <select
            name=''
            id=''
            className='h-8 px-4 capitalize text-sm text-black text-left bg-white hover:bg-slate-100 outline-none'
            defaultValue=''
          >
            <option value='' disabled>
              Giá
            </option>
            <option value='price:asc'>Giá: từ thấp đến cao</option>
            <option value='price:desc'>Giá: từ cao đến thấp</option>
          </select>
        </div>

        {/* page navigate */}
        <div className='flex items-center'>
          <div className=''>
            <span className='text-orange'>1</span>
            <span>/2</span>
          </div>
          <div className='ml-2'>
            {/* Chevron icons */}
            {/* < icon */}
            <button className='px-3 h-8 rounded-tl-sm rounded-bl-sm bg-white/60 hover:bg-slate-100 cursor-not-allowed shadow'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                fill='none'
                viewBox='0 0 24 24'
                strokeWidth={1.5}
                stroke='currentColor'
                className='size-4'
              >
                <path strokeLinecap='round' strokeLinejoin='round' d='M15.75 19.5 8.25 12l7.5-7.5' />
              </svg>
            </button>
            {/* < icon */}
            <button className='px-3 h-8 rounded-tr-sm rounded-br-sm bg-white hover:bg-slate-100 shadow'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                fill='none'
                viewBox='0 0 24 24'
                strokeWidth={1.5}
                stroke='currentColor'
                className='size-4'
              >
                <path strokeLinecap='round' strokeLinejoin='round' d='m8.25 4.5 7.5 7.5-7.5 7.5' />
              </svg>
              {/* end icon */}
            </button>
          </div>
        </div>
        {/* end page navigate */}
      </div>
      {/* end content */}
    </div>
  )
}
