import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="h-screen">
      <div className='flex w-full h-full items-center justify-center text-2xl'>
        <div className="flex flex-col  bg-gray-100 w-[600px] h-[220px] p-10  rounded-xl ">
          <h2>Not Found &nbsp; :(</h2>
          <p className="text-sm mt-2">Could not find a requested resource</p>
          <Link href="/"> <div className="w-fit py-2 mt-10 rounded-lg text-green-700 ">Return Home</div></Link>
        </div>
      </div>
    </div>
  )
}