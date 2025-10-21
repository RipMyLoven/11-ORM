namespace _11_ORM.Models
{
    public class Arve
    {
        public int Id { get; set; }
        public DateTime Kuupaev { get; set; }
        public decimal TarbimiseKogus { get; set; }
        public decimal Summa { get; set; }

        public int MaksestaatusId { get; set; }
        public Maksestaatus? Maksestaatus { get; set; }

        public int TarbijaId { get; set; }
        public Tarbija? Tarbija { get; set; }
    }
}
