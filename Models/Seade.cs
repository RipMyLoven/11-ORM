namespace _11_ORM.Models
{
    public class Seade
    {
        public int Id { get; set; }
        public string Nimetus { get; set; } = string.Empty;
        public string Tootja { get; set; } = string.Empty;
        public DateTime JargmineHooldusaeg { get; set; }
        public decimal Jaakmaksumus { get; set; }
        public decimal Soetusmaksumus { get; set; }
        public bool Aktiivne { get; set; }
    }
}
