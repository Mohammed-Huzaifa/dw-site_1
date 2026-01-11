import FlowingMenu from './FlowingMenu'

const demoItems = [
  { link: '#why-us', text: 'We Solve For X', image: './water.jpg' }
];

export function FlowingSection() {
    return(
        <div className='lg:py-60'>
            <div style={{ height: '150px', position: 'relative' }}>
              <FlowingMenu items={demoItems} />
            </div>
        </div>
    )
}    
