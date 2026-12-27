import React from 'react'
import { Link } from 'react-router-dom'
import path from '../../../constants/path'
import Input from '../../../components/Input'
import Button from '../../../components/Button'
export const StarIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 64 64' {...props}>
    <path fill='#ffce31' d='M62 25.2H39.1L32 3l-7.1 22.2H2l18.5 13.7l-7 22.1L32 47.3L50.5 61l-7.1-22.2z' />
  </svg>
)

export default function AsideFilter() {
  return (
    <div className='py-4'>
      {/* TẤT CẢ DANH MỤC */}
      <Link to={path.home} className='flex items-center font-bold capitalize'>
        <svg viewBox='0 0 12 10' className='w-3 h-4 mr-3 fill-current'>
          <g fillRule='evenodd' stroke='none' strokeWidth={1}>
            <g transform='translate(-373 -208)'>
              <g transform='translate(155 191)'>
                <g transform='translate(218 17)'>
                  <path d='m0 2h2v-2h-2zm4 0h7.1519633v-2h-7.1519633z' />
                  <path d='m0 6h2v-2h-2zm4 0h7.1519633v-2h-7.1519633z' />
                  <path d='m0 10h2v-2h-2zm4 0h7.1519633v-2h-7.1519633z' />
                </g>
              </g>
            </g>
          </g>
        </svg>
        Tất cả danh mục
      </Link>
      <div className='bg-gray-300 my-4 h-[1px]' />
      <ul>
        <li className='py-2 pl-2'>
          <Link to={path.home} className='relative px-2 text-orange font-semibold capitalize'>
            <svg viewBox='0 0 4 7' className='w-2 h-2 fill-orange absolute top-1 -left-2.5'>
              <polygon points='4 3.5 0 0 0 7' />
            </svg>
            Thời trang nam
          </Link>
        </li>
        <li className='py-2 pl-2'>
          <Link to={path.home} className='relative px-2'>
            Áo khoác
          </Link>
        </li>
        <li className='py-2 pl-2'>
          <Link to={path.home} className='relative px-2'>
            Áo vest và blazer
          </Link>
        </li>
        <li className='py-2 pl-2'>
          <Link to={path.home} className='relative px-2'>
            Áo hoodie, áo len & áo Vest
          </Link>
        </li>
      </ul>
      {/* </TẤT CẢ DANH MỤC> */}

      {/* FILTER */}
      <Link to={path.home} className='flex items-center font-bold mt-4 uppercase'>
        <svg
          xmlns='http://www.w3.org/2000/svg'
          fill='none'
          viewBox='0 0 24 24'
          strokeWidth={1.5}
          stroke='currentColor'
          className='w-3 h-4 mr-3'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z'
          />
        </svg>
        bộ lọc tìm kiếm
      </Link>
      {/* /FILTER */}
      {/* KHOẢNG GÍA */}
      <div className='bg-gray-300 my-4 h-[1px]' />
      <div className='my-5'>
        <form className='mt-2'>
          <div className='flex items-start'>
            <Input
              type='text'
              className='grow'
              name='form'
              placeholder='TỪ'
              classNameInput='p-1 w-full text-sm outline-none border border-gray-300 focus:border-gray-500 rounded-sm focus:shadow-sm'
            />
            <div className='mx-2 mt-2 shrink-0'> - </div>
            <Input
              type='text'
              className='grow'
              name='form'
              placeholder='ĐẾN'
              classNameInput='p-1 w-full text-sm outline-none border border-gray-300 focus:border-gray-500 rounded-sm focus:shadow-sm'
            />
          </div>
          <Button className='w-full p-2 uppercase bg-orange text-white text-sm hover:bg-orange/80 flex justify-center items-center'>
            áp dụng
          </Button>
        </form>
      </div>
      {/* /KHOẢNG GÍA */}

      {/* border */}
      <div className='bg-gray-300 my-4 h-[1px]' />
      {/* ĐÁNH GÍA */}
      <div className='text-sm'>Đánh Giá</div>
      <ul className='my-2'>
        <li className='py-1 pl-2'>
          <Link to='' className='flex self-end text-sm'>
            {Array(5)
              .fill(0)
              .map((_, index) => (
                //star icon
                <StarIcon key={index} />
              ))}
            <span>Trở lên</span>
          </Link>
        </li>
        <li className='py-1 pl-2'>
          <Link to='' className='flex items-center text-sm'>
            {Array(5)
              .fill(0)
              .map((_, index) => (
                //star icon
                <StarIcon key={index} />
              ))}
            <span>Trở lên</span>
          </Link>
        </li>
      </ul>
      <div className='bg-gray-300 my-4 h-[1px]' />
      <Button className='w-full px-2 py-2 bg-orange hover:bg-orange/80 text-white uppercase text-sm flex items-center justify-center'>
        Xoá tất cả
      </Button>
    </div>
  )
}
