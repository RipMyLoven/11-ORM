using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using _11_ORM.Data;
using _11_ORM.Models;

namespace _11_ORM.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TarbijaController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public TarbijaController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Tarbija
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Tarbija>>> GetTarbijas()
        {
            return await _context.Tarbijas.ToListAsync();
        }

        // GET: api/Tarbija/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Tarbija>> GetTarbija(int id)
        {
            var tarbija = await _context.Tarbijas.FindAsync(id);

            if (tarbija == null)
            {
                return NotFound();
            }

            return tarbija;
        }

        // PUT: api/Tarbija/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutTarbija(int id, Tarbija tarbija)
        {
            if (id != tarbija.Id)
            {
                return BadRequest();
            }

            // Validate that the foreign keys exist
            var kontaktExists = await _context.Kontaktandmeds.AnyAsync(k => k.Id == tarbija.KontaktandmedId);
            var asukohtExists = await _context.Asukohas.AnyAsync(a => a.Id == tarbija.AsukohtId);

            if (!kontaktExists)
            {
                return BadRequest($"Contact with ID {tarbija.KontaktandmedId} does not exist.");
            }

            if (!asukohtExists)
            {
                return BadRequest($"Location with ID {tarbija.AsukohtId} does not exist.");
            }

            _context.Entry(tarbija).State = EntityState.Modified; try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!TarbijaExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/Tarbija
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Tarbija>> PostTarbija(Tarbija tarbija)
        {
            // Validate that the foreign keys exist
            var kontaktExists = await _context.Kontaktandmeds.AnyAsync(k => k.Id == tarbija.KontaktandmedId);
            var asukohtExists = await _context.Asukohas.AnyAsync(a => a.Id == tarbija.AsukohtId);

            if (!kontaktExists)
            {
                return BadRequest($"Contact with ID {tarbija.KontaktandmedId} does not exist.");
            }

            if (!asukohtExists)
            {
                return BadRequest($"Location with ID {tarbija.AsukohtId} does not exist.");
            }

            _context.Tarbijas.Add(tarbija);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetTarbija", new { id = tarbija.Id }, tarbija);
        }

        // DELETE: api/Tarbija/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTarbija(int id)
        {
            var tarbija = await _context.Tarbijas.FindAsync(id);
            if (tarbija == null)
            {
                return NotFound();
            }

            _context.Tarbijas.Remove(tarbija);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool TarbijaExists(int id)
        {
            return _context.Tarbijas.Any(e => e.Id == id);
        }
    }
}
