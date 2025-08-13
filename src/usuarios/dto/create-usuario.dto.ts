import { ApiProperty } from "@nestjs/swagger";

export class CreateUsuarioDto {

    @ApiProperty()
    public nombre: string;
    @ApiProperty()
    public correoelectronico: string;
    @ApiProperty()
    public contrasenia: string;
    @ApiProperty()
    public direccion: string;
}
