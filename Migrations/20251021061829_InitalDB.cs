using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace _11_ORM.Migrations
{
    /// <inheritdoc />
    public partial class InitalDB : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Asukohas",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Tanav = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Maja = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Linn = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Postiindeks = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Asukohas", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Kontaktandmeds",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Telefon = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Email = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Kontaktandmeds", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Maksestaatus",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Makstud = table.Column<bool>(type: "bit", nullable: false),
                    Maksetahtaeg = table.Column<DateTime>(type: "datetime2", nullable: false),
                    MakstudSumma = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MaksmiseKuupaev = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Maksestaatus", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Seades",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Nimetus = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Tootja = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    JargmineHooldusaeg = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Jaakmaksumus = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Soetusmaksumus = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Aktiivne = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Seades", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Tarbijas",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Nimi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    KontaktandmedId = table.Column<int>(type: "int", nullable: false),
                    AsukohtId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Tarbijas", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Tarbijas_Asukohas_AsukohtId",
                        column: x => x.AsukohtId,
                        principalTable: "Asukohas",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Tarbijas_Kontaktandmeds_KontaktandmedId",
                        column: x => x.KontaktandmedId,
                        principalTable: "Kontaktandmeds",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Arves",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Kuupaev = table.Column<DateTime>(type: "datetime2", nullable: false),
                    TarbimiseKogus = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Summa = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MaksestaatusId = table.Column<int>(type: "int", nullable: false),
                    TarbijaId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Arves", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Arves_Maksestaatus_MaksestaatusId",
                        column: x => x.MaksestaatusId,
                        principalTable: "Maksestaatus",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Arves_Tarbijas_TarbijaId",
                        column: x => x.TarbijaId,
                        principalTable: "Tarbijas",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Arves_MaksestaatusId",
                table: "Arves",
                column: "MaksestaatusId");

            migrationBuilder.CreateIndex(
                name: "IX_Arves_TarbijaId",
                table: "Arves",
                column: "TarbijaId");

            migrationBuilder.CreateIndex(
                name: "IX_Tarbijas_AsukohtId",
                table: "Tarbijas",
                column: "AsukohtId");

            migrationBuilder.CreateIndex(
                name: "IX_Tarbijas_KontaktandmedId",
                table: "Tarbijas",
                column: "KontaktandmedId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Arves");

            migrationBuilder.DropTable(
                name: "Seades");

            migrationBuilder.DropTable(
                name: "Maksestaatus");

            migrationBuilder.DropTable(
                name: "Tarbijas");

            migrationBuilder.DropTable(
                name: "Asukohas");

            migrationBuilder.DropTable(
                name: "Kontaktandmeds");
        }
    }
}
