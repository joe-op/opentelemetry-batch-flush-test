module Main where

import Prelude

import Effect (Effect)
import Effect.Console (log)
import Tracing as Tracing

main :: Effect Unit
main = do
  Tracing.initialize
  log "Tracing initialized"

