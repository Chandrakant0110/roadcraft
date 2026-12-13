import assert from 'node:assert/strict';
import { Box3,Vector3 } from 'three';
import { furia } from '../src/furia/model.js';
import { VEHICLES } from '../src/content.js';
for (const [id,spec] of Object.entries(VEHICLES)) {
  if (!spec.body && id!=='furia') continue;
  const model=furia(spec.body);
  for (const side of ['L','R']) {
    const door=model.getObjectByName('Door'+side);
    assert(door?.children.length,id);
    for(const angle of [0,1]) {
      door.rotation.y=angle;
      const size=new Box3().setFromObject(model).getSize(new Vector3());
      assert(size.x>1 && size.x<6 && size.y>1 && size.y<3 && size.z>3 && size.z<7,id);
    }
    door.rotation.y=0;
  }
}
console.log('Vehicle bounds and both door hinges passed');
