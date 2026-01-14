module Tracing
  ( initialize
  ) where

import Prelude
import Effect (Effect)

foreign import _initialize :: Effect Unit

initialize :: Effect Unit
initialize = _initialize
