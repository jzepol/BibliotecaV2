import { NextResponse } from 'next/server'
import { checkVencimientos } from '../../../../../lib/checkVencimientos'

export async function POST() {
  try {
    const cantidadEnviados = await checkVencimientos()
    
    return NextResponse.json({
      success: true,
      message: `Se enviaron ${cantidadEnviados} recordatorios de vencimiento`,
      cantidadEnviados
    })
  } catch (error) {
    console.error('Error al verificar vencimientos:', error)
    return NextResponse.json(
      { 
        success: false, 
        message: 'Error al verificar vencimientos',
        error: error instanceof Error ? error.message : 'Error desconocido'
      },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const cantidadEnviados = await checkVencimientos()
    
    return NextResponse.json({
      success: true,
      message: `Se enviaron ${cantidadEnviados} recordatorios de vencimiento`,
      cantidadEnviados
    })
  } catch (error) {
    console.error('Error al verificar vencimientos:', error)
    return NextResponse.json(
      { 
        success: false, 
        message: 'Error al verificar vencimientos',
        error: error instanceof Error ? error.message : 'Error desconocido'
      },
      { status: 500 }
    )
  }
} 