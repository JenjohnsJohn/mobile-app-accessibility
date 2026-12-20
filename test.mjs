import assert from 'node:assert/strict';
import * as api from './src/index.mjs';
assert.deepEqual(api.review([{id:1,label:' ',action:true}]),[[1,'missing accessible name'],[1,'missing action role']]);
assert.deepEqual(api.review([{id:2,label:'Next',role:'button',action:true}]),[]);
