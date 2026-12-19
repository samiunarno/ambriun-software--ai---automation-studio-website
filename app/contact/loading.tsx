export default function Loading() {
  return <div className="wrap min-h-[65vh] py-28" aria-busy="true">
    <div className="loading-bar w-28 h-3" />
    <div className="loading-bar w-3/4 max-w-3xl h-16 my-7"/>
    <div className="loading-bar w-2/3 max-w-xl h-5 mb-4"/>
    <div className="loading-bar w-1/2 max-w-md h-5"/>
  </div>;
}
