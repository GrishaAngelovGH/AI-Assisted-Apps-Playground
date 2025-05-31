import Label from 'components/Label'

const Sidebar = ({ categories, onCheck }) => {
  return (
    <>
      <Label>Please select items</Label>
      <ul>
        {categories.map((category) => (
          <li key={category} className="p-2 ">
            <label className='flex items-center'>
              <input
                type="checkbox"
                value={category}
                className='w-[20px] h-[20px]'
                onChange={(e) => onCheck(e.target.value, e.target.checked)}
              />
              <span className="ml-2">{category}</span>
            </label>
          </li>
        ))}
      </ul>
    </>
  );
};

export default Sidebar;