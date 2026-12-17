export default function Banner({photo,tag,title}){
  return (
    <div className="banner">
      <img
        src={'/img/'+photo+'.jpg'}
        alt=""
        fetchPriority="high"
      />

      <div className="wrap">
        <div className="eyebrow">{tag}</div>
        <h1>{title}</h1>
      </div>
    </div>
  )
}
