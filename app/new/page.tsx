/*
Flexbox version
<div className="flex flex-col items-center justify-center space-y-6 mt-2">
  <div className="h-16 w-16 rounded-full bg-blue-500"></div>
  <div className="h-16 w-16 rounded-full bg-orange-500"></div>
  <div className="h-16 w-16 rounded-full bg-green-500"></div>
</div>


Grid version
If you don't provide the width, it will try to fit the element on one row
<div className="grid grid-cols-3 gap-2 mt-2 mx-2">
  <div className="h-16 w-16 rounded-full bg-blue-500"></div>
  <div className="h-16 w-16 rounded-full bg-orange-500"></div>
  <div className="h-16 w-16 rounded-full bg-green-500"></div>
</div>
*/

export default function newPage() {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 mt-2">
      <div className="h-16 w-16 rounded-full bg-blue-500"></div>
      <div className="h-16 w-16 rounded-full bg-orange-500"></div>
      <div className="h-16 w-16 rounded-full bg-green-500"></div>
    </div>
  );
}
