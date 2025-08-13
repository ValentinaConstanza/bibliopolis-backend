import { ApiProperty } from "@nestjs/swagger";

export class Usuario {
    @ApiProperty()
    public id: number; 
    @ApiProperty()
    public nombre: string;
    @ApiProperty()
    public correoelectronico: string; 
    @ApiProperty()
    public contrasenia: string;
    @ApiProperty()
    public direccion: string;

    constructor(
        id:number, 
        nombre: string, 
        correoelectronico: string, 
        constrasenia: string, 
        direccion: string
    ) {
        this.id=id;
        this.nombre=nombre;
        this.correoelectronico=correoelectronico;
        this.contrasenia= constrasenia;
        this.direccion= direccion;
    }
}
