
import React from 'react';

type ChildrenProps = {
	children: React.ReactNode;
};
export function Button({children}:ChildrenProps) {
  return (
	<>
	<button>{children}</button>
	</>
  )
}