import { all, fork } from 'redux-saga/effects'

import { authSaga } from './sagas/auth-saga'
import { uiSaga } from './sagas/ui-saga'

export function* rootSaga() {
  yield all([fork(authSaga), fork(uiSaga)])
}
