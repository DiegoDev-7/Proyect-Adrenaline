import flowerOne from "../../assets/image/flowerOne.png"
import flowerTwo from "../../assets/image/FlowerTwo.png"
import flowerThree from "../../assets/image/FlowerThree.png"
import leavesRose from "../../assets/image/LeavesRose.png"


// Images
const flowerSet = [
  {
    name: "flower-one",
    src: flowerOne,
  },
  {
    name: "flower-two",
    src: flowerTwo,
  },
  {
    name: "flower-three",
    src: flowerThree,
  },
  {
    name: "leaves-rose",
    src: leavesRose,
  },
  {
    name: "leaves-rose",
    src: leavesRose,
  }
]

const flowers = Array.from({ length: 15 }, (_, index) => ({
  ...flowerSet[index % flowerSet.length],
  id: index,
}))


function FallingFlowers() {
  return (
    <div className="falling-flowers" aria-hidden="true">

      {flowers.map(({ id, name, src }) => (
        <img
          className={`falling-flower falling-flower--${name}`}
          key={`${name}-${id}`}
          src={src}
          alt=""
          draggable={false}
        />
      ))}

    </div>
  )
}

export default FallingFlowers
