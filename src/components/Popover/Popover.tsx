import React, { type ElementType } from 'react'
import { useCallback, useState, useId } from 'react'
import { FloatingPortal, useFloating, arrow, shift, offset, type Placement } from '@floating-ui/react'
import { motion, AnimatePresence } from 'motion/react'

interface Props {
  children: React.ReactNode
  renderPopover: React.ReactNode
  className?: string
  as?: ElementType
  initialOpen?: boolean
  placement?: Placement
}

export default function Popover({
  children,
  className,
  renderPopover,
  as: Element = 'div',
  initialOpen,
  placement = 'bottom-end'
}: Props) {
  const [isOpen, setIsOpen] = useState(initialOpen || false)
  const [arrowElement, setArrowElement] = useState<HTMLSpanElement | null>(null)
  const { refs, floatingStyles, middlewareData } = useFloating({
    open: isOpen,
    onOpenChange: setIsOpen,
    middleware: arrowElement ? [offset(5), shift(), arrow({ element: arrowElement })] : [],
    placement: placement
  })
  const id = useId()
  const setReference = useCallback((node: HTMLElement | null) => refs.setReference(node), [refs])
  const setFloating = useCallback((node: HTMLElement | null) => refs.setFloating(node), [refs])
  return (
    <Element
      className={className}
      ref={setReference}
      //hover sẽ hiển thị nội dung
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {children}
      <FloatingPortal id={id}>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              ref={setFloating}
              style={floatingStyles}
              className='w-max origin-top'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div
                className='origin-top'
                style={{
                  transformOrigin: middlewareData.arrow?.x != null ? `${middlewareData.arrow.x + 11}px 0px` : '50% 0px'
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ duration: 0.2 }}
              >
                <span
                  ref={setArrowElement}
                  //set dấu arrow cho popover
                  className='border-x-transparent border-t-transparent border-b-white border-[11px] absolute -translate-y-full'
                  style={{
                    position: 'absolute',
                    left: middlewareData.arrow?.x,
                    top: middlewareData.arrow?.y
                  }}
                />
                {renderPopover}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </FloatingPortal>
    </Element>
  )
}
